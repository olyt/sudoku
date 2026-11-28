import styled from 'styled-components';

export const ModalDialog = styled.dialog`
    width: 25%;
    height: 40%;
    padding: 0;
    border: none;
    border-radius: 25px;
    overflow: hidden;
    background: ${({ theme }) => theme.primaryLight};

    &::backdrop {
        background: rgba(0, 0, 0, 0.65);
    }

    @media (min-width: ${({ theme }) =>
            theme.breakpoints.smPlus}) and (max-width: ${({ theme }) =>
            theme.breakpoints.lg}) {
        width: 50%;
        height: 50%;
    }

    @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
        width: 80%;
        height: 50%;
    }
`;

export const ModalContent = styled.div`
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
`;
