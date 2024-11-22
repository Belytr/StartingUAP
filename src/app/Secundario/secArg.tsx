import Image from 'next/image';
function ArgentinaSection() {
    return (
        <div className=" flex flex-col items-center w-[90%]">

            <Image className='' src="/img/Secundario.png" width={500} height={500} alt="Secundario" />

            <h3 className="text-2xl font-bold">Secundario Argentino</h3>

            <h4 className="text-lg">
                -Analítico con las notas de los años cursados en el secundario.
            </h4>

            <h4 className="text-lg">
                -Certificado en el caso de tenerlo (foto de la derecha).
            </h4>
            <Image src="/img/TituloTramite.jpg" width={600} height={500} alt="Titulo del Secundario" />
            <h4 >-Si tu título está en trámite, solicitá un certificado de títuto secundario en trámite.</h4>
            <h4 >-Debe decir<span className="font-bold"> NO ADEUDA MATERIAS.</span> </h4>
            
            <div className=' bg-[#f4ff91] p-5 items-center rounded-lg shadow-md flex flex-col'>
            <Image src="/img/advertencia.png" width={50} height={50} alt="Logo Uap" />
            <h4 >En el caso de <span className="font-bold"> ADEUDAR</span> materias:</h4>
            <h4 >-Podrás matricularte de manera condicional si adeudás hasta <span className="font-bold"> DOS (2)</span>  asignaturas de la educación secundaria; para ello deberás presentar un Certificado de asignaturas adeudadas. La condición para continuar cursando en la UAP, es que apruebes estos exámenes hasta el <span className="font-bold"> 30 de abril</span> del año lectivo en curso. Enviá la constancia de haber aprobado al email (secretaria.academica@uap.edu.ar). Si no aprobás y no terminás tus estudios secundarios en la fecha indicada, los estudios cursados condicionalmente en la UAP, carecerán de toda validez y de todo efecto legal. Deberás hacer abandono de carrera y volver a cursar en el siguiente cuatrimestre o año.</h4>
            <h4 >-Recordá: Constancia de cursado con las materias adeudadas.</h4>
            <h4 >-Debe ser un máximo de 2 materias.</h4>
            </div>
        </div>
    )
}
export default ArgentinaSection;