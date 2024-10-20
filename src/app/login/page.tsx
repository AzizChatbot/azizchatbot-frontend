import LoginForm from "@/components/login-form";
export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-80 px-4">
      <div className="w-full min-w-[700px]">
        <LoginForm />
      </div>
    </div>
  );
}
