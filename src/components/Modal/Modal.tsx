import { FC, MouseEventHandler, useEffect, useRef } from 'react';
import { leaveAfterWin } from '../../context/operations';
import {
    useAppDispatch,
    useIsGameWon,
    useModal,
} from '../../context/AppContext';
import WinBanner from '../WinBanner/WinBanner';
import DifficultyBlock from '../DifficultyBlock/DifficultyBlock';
import { ModalContent, ModalDialog } from './styles';
import { setModalComponent, setModalIsOpen } from '../../context/modal/actions';
import GeneratorsBlock from '../GeneratorsBlock/GeneratorsBlock';
import { EModalComponents } from '../../context/types';

const components: { [Key: string]: FC } = {
    DifficultyBlock,
    GeneratorsBlock,
    WinBanner,
};

/**
 * Native modal dialog driven by the modal state slice.
 * @returns {React.JSX.Element} - the dialog element
 */
const Modal: FC = () => {
    const modal = useModal();
    const isGameWon = useIsGameWon();
    const dispatch = useAppDispatch();
    const dialogRef = useRef<HTMLDialogElement>(null);
    const Component = components[modal.component];

    /** Closes the modal in state, leaving the won game if needed. */
    const closeModal = (): void => {
        if (isGameWon) {
            dispatch(leaveAfterWin());
        }

        dispatch(setModalIsOpen(false));
        dispatch(setModalComponent(EModalComponents.Empty));
    };

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!modal.isOpen) {
            return;
        }

        dialog?.showModal();

        return () => {
            dialog?.close();
        };
    }, [modal.isOpen]);

    /** Syncs state when the browser closes the dialog (Esc, back gesture). */
    const closeModalOnNativeClose = (): void => {
        const wasClosedByState = !modal.isOpen;

        if (wasClosedByState) {
            return;
        }

        closeModal();
    };

    /**
     * Closes the modal when the backdrop is clicked.
     * @param {React.MouseEvent<HTMLDialogElement>} event - click event
     */
    const closeModalOnBackdropClick: MouseEventHandler<HTMLDialogElement> = (
        event
    ) => {
        const isBackdropClick = event.target === event.currentTarget;

        if (isBackdropClick) {
            closeModal();
        }
    };

    return (
        <ModalDialog
            ref={dialogRef}
            onClose={closeModalOnNativeClose}
            onClick={closeModalOnBackdropClick}
        >
            <ModalContent>{modal.isOpen && <Component />}</ModalContent>
        </ModalDialog>
    );
};

export default Modal;
