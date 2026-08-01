import { requireChatGPTUser } from "../chatgpt-auth";
import { RegistrationForm } from "./RegistrationForm";

export const dynamic = "force-dynamic";

export default async function RegisterPage() {
  const user = await requireChatGPTUser("/register");
  return <main className="registration-page"><section className="registration-card"><a className="brand" href="/">G<span>I</span>A</a><span className="eyebrow">ПЕРВЫЙ ШАГ</span><h1>Создайте профиль GIA</h1><p>Выберите роль. Административные права назначаются только владельцем платформы.</p><RegistrationForm initialName={user.fullName ?? user.email} /></section></main>;
}
