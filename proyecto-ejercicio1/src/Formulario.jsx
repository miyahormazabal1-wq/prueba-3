
function Formulario({onCambio}) {
    return (
        <div>
            <h1>Nombre: </h1>
            <input
             type="text"
             placeholder="Escribe tu nombre"
             onChange={(e)=>onCambio(e.target.value)} />
        </div>
    )
}

export default Formulario;