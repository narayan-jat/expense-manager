import React from 'react';
import { formatCurrency } from '../utils/formatCurrency';
import { BRAND } from '../constants/theme';

function OverviewCard({ iconSrc, label, value }) {
  return (
    <div
      className="d-flex flex-row p-3 align-items-center h-100 overview-card"
      style={{
        backgroundColor: BRAND.surfaceMuted,
        borderRadius: 8,
        boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
      }}
    >
      <img src={iconSrc} width={40} height={40} alt="" aria-hidden />
      <div className="d-flex flex-column align-items-start ms-3">
        <span className="text-muted small text-uppercase fw-semibold">{label}</span>
        <span className="fs-5 fw-bold tabular-nums">{formatCurrency(value)}</span>
      </div>
    </div>
  );
}

export default OverviewCard;
