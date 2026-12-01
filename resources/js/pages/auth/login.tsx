import AuthMascotPage from '@/components/auth-mascot-page';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <AuthMascotPage
            initialMode="login"
            status={status}
            canResetPassword={canResetPassword}
        />
    );
}

Login.layout = null;

