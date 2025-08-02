import { useState } from 'react';
import './style.css';
import closeEye from '../../assets/close-eye.svg';
import openEye from '../../assets/open-eye.svg';
import * as Yup from 'yup';

const schema = Yup.object().shape({
  nome: Yup.string().required("Nome é obrigatório"),
  email: Yup.string().email("E-mail inválido").required("E-mail é obrigatório"),
  telefone: Yup.string().required("Telefone é obrigatório"),
  senha: Yup.string().min(6, "Mínimo de 6 caracteres").required("Senha obrigatória"),
  confirmarSenha: Yup.string()
    .oneOf([Yup.ref("senha"), null], "Senhas não conferem")
    .required("Confirmação obrigatória"),
});

function Main() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    senha: '',
    confirmarSenha: ''
  });

  const [erro, setErro] = useState('');
  const [sucess, setSucess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setSucess('');

    try {
      await schema.validate(formData, { abortEarly: false });
      setSucess("Cadastro efetuado com sucesso!");
      console.log("Dados validados com sucesso:", formData);

      setFormData({
        nome: '',
        email: '',
        telefone: '',
        senha: '',
        confirmarSenha: ''
      });
    } catch (err) {
      if (err instanceof Yup.ValidationError) {
        const messages = err.errors.join(" | ");
        setErro(messages);
        console.log("Erros de validação:", err.errors);
      } else {
        setErro("Erro inesperado.");
      }
    }
  };

  return (
    <div className='container'>
      <form onSubmit={handleSubmit}>
        <div className='caixaLogin'>
          <h1>Cadastro</h1>

          <input
            className="inputPadrao"
            type='text'
            name='nome'
            placeholder='Nome'
            value={formData.nome}
            onChange={handleChange}
          />

          <input
            className="inputPadrao"
            type='email'
            name='email'
            placeholder='E-mail'
            value={formData.email}
            onChange={handleChange}
          />

          <input
            className="inputPadrao"
            type='text'
            name='telefone'
            placeholder='Telefone'
            value={formData.telefone}
            onChange={handleChange}
          />

          <div className='inputSenhaContainer'>
            <input
              className="inputPadrao"
              type={showPassword ? 'text' : 'password'}
              name='senha'
              placeholder='Senha'
              value={formData.senha}
              onChange={handleChange}
            />
            <img
              className="eyeIcon"
              src={showPassword ? closeEye : openEye}
              alt='Mostrar/Esconder senha'
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          <div className='inputSenhaContainer'>
            <input
              className="inputPadrao"
              type={showConfirmPassword ? 'text' : 'password'}
              name='confirmarSenha'
              placeholder='Confirmar Senha'
              value={formData.confirmarSenha}
              onChange={handleChange}
            />
            <img
              className="eyeIcon"
              src={showConfirmPassword ? closeEye : openEye}
              alt='Mostrar/Esconder confirmação'
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            />
          </div>

          <button type='submit'>Cadastrar</button>
          {erro && <span style={{ color: 'red' }}>{erro}</span>}
          {sucess && <strong style={{ color: 'green' }}>{sucess}</strong>}
        </div>
      </form>
    </div>
  );
}

export default Main;
