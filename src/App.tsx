import { Container } from './components/Container';
import { MainForm } from './components/MainForm';
import { DefaultInput } from './components/DefaultInput';
import { DefaultButton } from './components/DefaultButton';

import { Mail, Lock } from 'lucide-react';

import './styles/global.css';
import './styles/theme.css';

export function App() {
  return (
    <Container>
      <MainForm>
        <h1>Login</h1>

        <form>
          <DefaultInput
            placeholder="E-mail"
            Icon={Mail}
          />

          <DefaultInput
            placeholder="Senha"
            type="password"
            Icon={Lock}
          />

          <DefaultButton>
            Entrar
          </DefaultButton>
        </form>
      </MainForm>
    </Container>
  );
}