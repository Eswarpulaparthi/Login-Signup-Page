import Image from "next/image";

function Google() {
  return (
    <button className="flex items-center justify-center mt-[20px] gap-3 w-[310px] h-[52px] outline-[var(--outln)] outline-1 rounded-[12px] shadow-[var(--shaw)]">
      <Image
        src="/icons/devicon_google.svg"
        height={24}
        width={24}
        alt="google icon"
      />
      <p className="font-semibold text-[15px] text-black">
        Continue with Google
      </p>
    </button>
  );
}

export default Google;
