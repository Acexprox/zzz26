import React from 'react';
import styled from 'styled-components';

const Card = () => {
  return (
    <StyledWrapper>
      <div className="card">
        <div className="blue-line"></div>
        <div className="features-icons">
          <div className="feature-item">
            <div className="icon shield">🛡️</div>
            <span>أمان</span>
          </div>
          <div className="feature-item">
            <div className="icon lightning">⚡</div>
            <span>سرعة</span>
          </div>
          <div className="feature-item">
            <div className="icon chart">📈</div>
            <span>ثقة</span>
          </div>
          <div className="feature-item">
            <div className="icon medal">🏅</div>
            <span>جودة</span>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .card {
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 370px;
    height: 470px;
    min-width: 370px;
    max-width: 370px;
    min-height: 470px;
    max-height: 470px;
    background: #ffffff !important;
    background-color: #ffffff !important;
    border-radius: 1rem;
    box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px,
      rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
    transition: all ease-in-out 0.3s;
    margin: 0 auto;
    flex-shrink: 0;
    flex-grow: 0;
    position: relative;
  }

  .card:hover {
    background: #ffffff !important;
    background-color: #ffffff !important;
    box-shadow: rgba(0, 0, 0, 0.09) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px,
      rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px,
      rgba(0, 0, 0, 0.09) 0px 32px 16px;
  }

  .blue-line {
    position: absolute;
    bottom: 80px;
    left: 20px;
    right: 20px;
    height: 4px;
    background-color: #e5e7eb;
    border-radius: 2px;
    overflow: hidden;
  }

  .blue-line::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 0%;
    background-color: #5eead4;
    border-radius: 2px;
    animation: progressLoad 15s linear forwards;
  }

  .features-icons {
    position: absolute;
    bottom: 15px;
    left: 20px;
    right: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    direction: rtl;
  }

  .feature-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    flex: 1;
    opacity: 0;
    transform: scale(0);
  }

  .feature-item:nth-child(1) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 12s;
  }

  .feature-item:nth-child(2) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 9s;
  }

  .feature-item:nth-child(3) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 6s;
  }

  .feature-item:nth-child(4) {
    animation: showIcon 0.5s ease-out forwards;
    animation-delay: 3s;
  }

  .feature-item .icon {
    font-size: 18px;
    line-height: 1;
  }

  .feature-item span {
    font-size: 12px;
    font-weight: 700;
    color: #374151;
    text-align: center;
    white-space: nowrap;
    font-family: 'Tajawal', Arial, sans-serif;
  }

  @keyframes progressLoad {
    0% {
      width: 0%;
    }
    100% {
      width: 100%;
    }
  }

  @keyframes showIcon {
    0% {
      opacity: 0;
      transform: scale(0);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }
`;

export default Card;