function Button({ children }) {
  return (
    <button className="w-[310px] h-[54px] mt-[16px] rounded-[20px] text-white font-bold bg-black outline-[var(--outln)]">
      {children}
    </button>
  );
}

export default Button;
