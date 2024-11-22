import Image from 'next/image';
import Link from 'next/link';
function ExtranjeroSection() {
  return (
    <div className="w-full flex flex-col items-center mt-1 ">
      <div>
        <Link href='https://linktr.ee/secretaria.academica.uap?lt_utm_source=lt_share_link#327375614'>
          <Image src="/img/docConvalidacion.jpg" width={600} height={500} alt="Titulo del Secundario" /></Link>
        <h4 className='mt-1'>-Para alumnos que terminaron con el secundario en el extranjero.</h4>
        <h4 >-Haz click en la imagen para ver la información de convalidación que el Ministerio de Educación de la Argentina solicita según en qué país finalizaste el secundario.</h4>
      </div>
      <div className="scroll-section1 flex flex-col items-center">
        <Link href='https://www.argentina.gob.ar/educacion/tramites/convalidar-titulo-secundario-de-paises-con-convenio'>
          <Image src="/img/convalidacion.jpg" width={400} height={500} alt="Titulo del Secundario" /></Link>
        <h4 className=' mt-1'>-En el caso de ya tener hecha la convalidación, subí el documento del mismo más abajo.</h4>
        <h4 >*Al hacer click en esta imagen, ves la página de convalidación para realizar la misma.</h4>
      </div>
    </div>
  )
}
export default ExtranjeroSection;