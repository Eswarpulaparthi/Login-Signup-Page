import Image from "next/image";
import MobileShell from "./(components)/layout/MobileShell";
import Button from "./(components)/ui/Button";
import Input from "./(components)/ui/Input";
import Google from "./(components)/ui/Google";
import PasswordInput from "./(components)/ui/Password";
function page() {
  return (
    <MobileShell>
      <div className="my-[60px]">
        <div className="flex justify-center">
          <div className="text-center">
            <div className="flex justify-center mb-[11px]">
              <Image src="/icons/logo.svg" alt="Logo" width={60} height={60} />
            </div>
            <p className="font-semibold text-[28px] text-black">Welcome back</p>
            <p className="font-semibold text-[15px] text-[var(--tx_color)] mt-[-5px]">
              Log in to continue
            </p>
          </div>
        </div>
        <Google />
        <div className="flex items-center justify-center gap-4 w-full my-[10px]">
          <div className="h-[1px] flex-1 bg-gray-300"></div>
          <p className="text-gray-500 text-sm">or</p>
          <div className="h-[1px] flex-1 bg-gray-300"></div>
        </div>

        <Input type="email" placeholder="Email" />
        <PasswordInput />
        <Button>Log in</Button>

        <p className="flex justify-center mt-[21] font-semibold text-[14] text-[var(--tx_color)]">
          Forget password?
        </p>

        <p className="flex justify-center mt-[21] font-semibold text-[14] text-[var(--tx_color)]">
          Don't have an account? <span className="text-black"> Sign up</span>
        </p>
      </div>
    </MobileShell>
  );
}

export default page;
