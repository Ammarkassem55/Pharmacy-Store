import React from "react";
import styles from "./Loading.module.css";
export default function Loading() {
  return (
    <div className={styles.loading}>
      <div className="preloader">
        <svg
          className="cart"
          viewBox="0 0 128 128"
          width="128px"
          height="128px"
        >
          <g
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="8"
          >
            <g className="cart__track">
              <polyline points="4,4 21,4 26,22 124,22 112,64 35,64 39,80 106,80" />
              <circle cx="43" cy="111" r="13" />
              <circle cx="102" cy="111" r="13" />
            </g>
            <g className="cart__lines">
              <polyline
                className="cart__top"
                points="4,4 21,4 26,22 124,22 112,64 35,64 39,80 106,80"
              />
              <g className="cart__wheel1">
                <circle
                  className="cart__wheel-stroke"
                  cx="43"
                  cy="111"
                  r="13"
                />
              </g>
              <g className="cart__wheel2">
                <circle
                  className="cart__wheel-stroke"
                  cx="102"
                  cy="111"
                  r="13"
                />
              </g>
            </g>
          </g>
        </svg>

        <div className="preloader__text">
          <p className="preloader__msg">Bringing you the goods…</p>
          <p className="preloader__msg preloader__msg--last">
            This is taking long...
          </p>
        </div>
      </div>
    </div>
  );
}
