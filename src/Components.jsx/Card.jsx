import { useState, useEffect } from "react";

function Card(props) {
  const [assistiu, setAssistiu] = useState(false);

 
  useEffect(() => {
    console.log(
      `${props.titulo}: ${assistiu ? "Já assistiu" : "Não assistiu"}`
    );
  }, [assistiu, props.titulo]);

  return (
    <div className="card">
      <img className="card-img" src={props.capa} alt={props.titulo} />

      <div className="card-content">
        <h1>{props.titulo}</h1>

        <p>
          <strong>Gênero:</strong> {props.genero}
        </p>
        <p>
          <strong>Ano:</strong> {props.ano}
        </p>
        <p>
          <strong>Nota:</strong> ⭐ {props.nota}
        </p>

        <button
          className={assistiu ? "btn assistiu" : "btn nao-assistiu"}
          onClick={() => setAssistiu(!assistiu)}
        >
          {assistiu ? "✅ Já assisti" : "❌ Não assisti"}
        </button>
      </div>
    </div>
  );
}

export default Card;
