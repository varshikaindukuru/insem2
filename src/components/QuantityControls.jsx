import React from "react";

function QuantityControls({ quantity, onIncrease, onDecrease }) {

  return (
    <div style={{ margin: "10px" }}>

      <button onClick={onDecrease}>-</button>

      <span style={{ margin: "0 10px" }}>
        {quantity}
      </span>

      <button onClick={onIncrease}>+</button>

    </div>
  );
}

export default QuantityControls;