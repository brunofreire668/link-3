import Titulo from "./Titulo";
import Paragrafo from "./Paragrafo";
import Imagem from "./Imagem";
import Botao from "./Botao";
import Usuario from "./Usuario";
import Produto from "./Produto";
import Saudacao from "./Saudacao";
import CardSimples from "./CardSimples";
import Rodape from "./Rodape";
import Status from "./Status";

function App() {
  return (
    <div>
      <Titulo texto="Meu Site" />
      <Paragrafo conteudo="Aprendendo React com Props" />
      <Imagem
        src="https://via.placeholder.com/150"
        alt="Imagem de exemplo"
      />
      <Botao label="Clique Aqui" />
      <Usuario nome="João" idade={20} />
      <Produto nome="Notebook" preco={3500} />
      <Saudacao nome="Bruno" />
      <CardSimples
        titulo="Curso React"
        descricao="Aprenda React do básico ao avançado."
      />
      <Status mensagem="Sistema Online" />
      <Rodape ano={2026} />
    </div>
  );
}

export default App;