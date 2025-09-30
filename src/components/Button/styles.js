import styled from "styled-components";

export const Container = styled.button`
    display: ${props => props.$isActive ? 'none' : 'flex'};
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin: 30px auto 0;
    padding: 14px 32px;
    background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
    color: white;
    border: none;
    border-radius: 50px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
    transition: transform 0.2s, box-shadow 0.2s;
    position: relative;
    top: 15px;

    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(139, 92, 246, 0.4);
    }

    &:active {
        transform: translateY(0);
    }
`