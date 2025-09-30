import styled, { keyframes } from "styled-components";

export const Container = styled.div`
    width: 100%;
    min-height: 100vh;
    background-color: #EDE9FE;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
`

export const Content = styled.div`
    width: 100%;
    max-width: 520px;
    display: flex;
    background-color: #FFFFFF;
    flex-direction: column;
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
    overflow: hidden;
`

export const Header = styled.div`
    background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
    color: white;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    font-size: 24px;
    z-index: 2;

    span {
        cursor: pointer;
    }

    p {
        font-weight: 600;
    }
`

export const Box = styled.div`
    padding: 30px;
    position: relative;
`

export const Modal = styled.div`
    position: absolute;
    width: 100%;
    padding: 15px;
    left: 0;
    top: ${props => props.$isOpen ? '0' : '-65px'};
    background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
    border: none;
    animation: slideDown 0.2s ease-in-out forwards;

    &:hover {
        background: linear-gradient(135deg,rgb(152, 110, 250) 0%,rgb(146, 86, 248) 100%);
    }

    @keyframes slideDown {
        0% {
            top: -65px
        }
        100% {
            top: 0;
        }
    }
`



export const OptionModal = styled.div`
    border: none;
    color: #fff;
    font-size: 24px;
`


export const Input = styled.input`
    width: 100%;
    font-size: 20px;
    border-radius: 7px;
    padding: 7px;
    border: 2px solid rgba(138, 92, 246, 0.63);
    outline: none;
`

export const Task = styled.div`
    width: 100%;
    padding: 15px 5px;
    //background-color: blue;
    border: none;
    border-radius: 5px;
    color: #6B7280;
    font-size: 24px;
    transition: all 0.8s cubic-bezier(0.075, 0.82, 0.165, 1);
    margin: 4px 0;

    .divTask {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .div-btn {
        display: flex;
        gap: 15px;
    }

    .divInput {
        display: flex;
        gap: 15px;
        align-items: center;
        
    }    
`

export const BtnDelete = styled.button`
    font-size: 20px;
    color: #6B7280;
    background: none;
    border: none;
`

export const BtnEdit = styled.button`
    font-size: 20px;
    color: #6B7280;
    background: none;
    border: none;
    display: ${props => props.$editTask ? 'none' : 'block'};
`

export const TaskName = styled.p`
    text-transform: capitalize; 
    font-style: ${props => props.$editTask ? 'italic' : 'none'};
    text-decoration: ${props => props.$editTask ? 'line-through' : 'none'};
    color: ${props => props.$editTask ? '#7c3aed' : ''};
`
        
    