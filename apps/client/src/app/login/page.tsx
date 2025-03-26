import { ThemeButton } from '@/components/ThemeButton';
import { LoginForm } from '@/app/login/components/LoginForm';

export default async function Page() {
  return (
    <>
      <div className="m-auto grid min-h-dvh items-center justify-center">
        <div className="absolute top-0 left-0">
          <ThemeButton bg={false} />
        </div>
        <div className="grid items-center gap-5">
          <div className="z-10 w-full max-w-[500px] rounded-lg border bg-card/30 shadow-sm backdrop-blur">
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="text-center text-2xl font-semibold tracking-tight">
                Вход в систему
              </h3>
              <p className="text-center text-sm text-muted-foreground">
                Введите логин и пароль от вашего аккаунта
              </p>
            </div>
            <div className="p-6 pt-0">
              <LoginForm />
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(50%_50%_at_50%_50%,_var(--color-primary)_0%,__var(--color-background))] opacity-[7%]"></div>
    </>
  );
}
