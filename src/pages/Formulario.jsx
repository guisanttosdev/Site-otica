import React from "react";

export default function Formulario () {
return (

    <div className="container mt-5 mb-5">
        <h2 className= "text-center mb-4">Precisao de Óculos</h2>
        
        <form className="border p-4 rounded shadow">

            {/*DADOS DO PACIENTE*/}
                <div className= "mb-3">
                    <label className="form-label">Paciente:</label>
                    <input type="type-text" className="form-control" placeholder="NomeCompleto" />
                 </div>

                 <div className="mb-3">
                    <label className="form-label">Idade:</label>
                    <input type="number" className= "form-control=" placeholder="Idade" /> 
                </div>
            {/* TABELA COM GRAUS */}
                <table className="table table-bordered text-center">
                <thead className="table-dark">
                    <tr>
                        <th></th>
                        <th>Esférico</th>
                        <th>Cilíndrico</th>
                        <th>Eixo</th>
                        <th>AV</th>
            
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>OD</strong></td>
                        <td><input type="text" className="form-control" /></td>
                        <td><input type="text" className="form-control" /></td>
                        <td><input type="text" className="form-control" /></td>
                        <td><input type="text" className="form-control" /></td>
                    </tr>
                    <tr>
                        <td><strong>OE</strong></td>
                        <td><input type="text" className="form-control" /></td>
                        <td><input type="text" className="form-control" /></td>
                        <td><input type="text" className="form-control" /></td>
                        <td><input type="text" className="form-control" /></td>
                        </tr>
                </tbody>
                </table>
                {/*TRATAMENTOS*/}
                <div className="mb-3">
                    <label className="form-label"></label>
                    <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="antrreflexo"/>
                        <label className="form-check-label" htmlFor="antirreflexo">AntiReflexo</label>
                    </div>
                    <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="filtroazul"/>
                        <label className="form-check-label" htmlFor="filtroazul">Filtro Azul</label>
                    </div>
                    <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="fotossensivel"/>
                        <label className="form-check-label" htmlFor="fotossensivel">Fotossensível</label>
                    </div>
                    <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="outro"/>
                        <label className="form-check-label" htmlFor="outro">Outro</label>
                    </div>
                </div>

                {/*Obervaçoes*/}
                <div className="mb-3">
                    <label className="form-label">Observações:</label>
                    <textarea className="form-control" rows="3"></textarea>
                </div>

                {/* Data */}
                <div className="mb-3">
                    <label className="form-label">Data:</label>
                    <input type="date" className="form-control" />
                </div>
                {/*Botão*/}
                <button type="submit" className="btn btn-primary w-100">
                    Salvar Prescrição
                </button>
        </form> 
    </div>

 );
}