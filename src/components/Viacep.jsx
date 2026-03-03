import { useState } from "react";

export default function ViaCep() {

  const [cep, setCep] = useState("");
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState("");

  function buscarCep() {

    fetch("https://viacep.com.br/ws/" + cep + "/json/")
      .then(function(response) {
        return response.json();
      })
      .then(function(dados) {

        if (dados.erro) {
          setErro("CEP não encontrado!");
          setDados(null);
          return;
        }

        setErro("");
        setDados(dados);

      })
      .catch(function() {
        setErro("Erro ao buscar CEP.");
        setDados(null);
      });
  }

  function limpar() {
    setCep("");
    setDados(null);
    setErro("");
  }

  return (
    <div className="container">
      <h1>Consulta CEP</h1>

      <input
        type="text"
        value={cep}
        onChange={(e) => setCep(e.target.value)}
        placeholder="Digite o CEP"
      />

      <button onClick={buscarCep}>Buscar</button>
      <button onClick={limpar}>Limpar</button>

      {erro && <p style={{color: "red"}}>{erro}</p>}

      {dados && (
        <div>
          <p><strong>CEP:</strong> {dados.cep}</p>
          <p><strong>Logradouro:</strong> {dados.logradouro}</p>
          <p><strong>Bairro:</strong> {dados.bairro}</p>
          <p><strong>Cidade:</strong> {dados.localidade}</p>
          <p><strong>Estado:</strong> {dados.uf}</p>
        </div>
      )}

    </div>
  );
}