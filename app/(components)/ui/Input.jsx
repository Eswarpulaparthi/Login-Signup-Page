function Input({ ...props }) {
  return (
    <div>
      <input
        {...props}
        className="font-semibold text-[15px] text-[var(--tx_color)] outline-[var(--outln)] outline-1 w-[310px] h-[52px] px-[32px] rounded-[12px] shadow-[var(--shaw)]"
      />
    </div>
  );
}

export default Input;
