import AuthMascotPage from '@/components/auth-mascot-page';

type Props = {
    passwordRules?: string;
};

export default function Register({ passwordRules }: Props) {
    return (
        <AuthMascotPage
            initialMode="register"
        />
    );
}

Register.layout = null;

