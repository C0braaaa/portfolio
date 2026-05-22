export function LiveProjectButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className=" border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base hover:bg-[#D7E2EA]/10 transition-colors"
      style={{ padding: "5px 10px", borderRadius: "10px", cursor: "pointer" }}
    >
      Detail
    </button>
  );
}
