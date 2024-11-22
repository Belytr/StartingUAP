"use client"
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { db } from '../Firebase';
import { get, child } from 'firebase/database';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface DocumentosType {
  dni?: {
    estado: string;
    observacion: string;
  };
  secundario?: {
    estado: string;
    observacion: string;
  };
  medico?: {
    estado: string;
    observacion: string;

  };

}

export default function Home() {
  const { data: session } = useSession();
  const [documentos, setDocumentos] = useState<DocumentosType>({});
  const router = useRouter();

  useEffect(() => {
    if (session) {
      // Lee los datos del usuario que inició sesión
      get(child(db, `/Usuario/${session.user.name}/documentos`))
        .then((snapshot) => {
          if (snapshot.exists()) {
            setDocumentos(snapshot.val());
          } else {
            console.log('No data available');
          }
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }, [session]);

  return (
    <div className='h-screen w-full bg-white flex flex-col items-center overflow-auto'>
      <div className=''>
        <button className='mt-2'>
          <Link href="/Home" className='flex border-solid bg-[#003c71] text-white rounded-lg border-sky-500 p-3 '> Volver</Link>
        </button>
      </div>
      <div className='text-black flex flex-col items-center m-4 '>
        <p>Pendiente: El documento está en espera de corrección y aprobación. Debés esperar la validación para avanzar.</p>
        <p>Desaprobado: La fiscalizadora identificó errores en el documento. Recibirás observaciones detalladas para corregir. Deberás volver a subir el documento corregido.</p>
        <p>Aprobado: El documento ha sido revisado y está correcto. Podés considerarlo como aprobado y finalizado.</p>
      </div>
      <div className=' mt-5 text-black w-full flex flex-col items-center'>
        <div className={` ${documentos.dni?.estado === 'Pendiente' ? 'bg-[#d5d6d8]' :
              documentos.dni?.estado === 'Desaprobado' ? 'bg-[#f3242438]' :
                documentos.dni?.estado === 'Aprobado' ? 'bg-[#24f35823]' : ''
              } m-2 p-2 border-2 rounded-lg w-[90%] shadow-lg`}>
          <p>Documento de Identidad</p>
          <p>
            Estado: {documentos.dni?.estado}
            <span className={`${documentos.dni?.estado === 'Pendiente' ? 'bg-gray-500' :
              documentos.dni?.estado === 'Desaprobado' ? 'bg-red-500' :
                documentos.dni?.estado === 'Aprobado' ? 'bg-green-500' : ''
              } h-3 w-3 ml-1 rounded-full inline-block mr-1`}></span>
          </p>
          <p>Observación: {documentos.dni?.observacion}</p>
          {documentos.dni?.estado === 'Desaprobado' && (
            <p>
              Volver a cargar datos:
              <>
                <Link href="/Dnibis" className='border-solid text-[#003c71] shadow-md text-center rounded-lg border-sky-500'>
                    Has click aquí
                </Link>
              </>
            </p>
          )}
        </div>
        <div className={` ${documentos.secundario?.estado === 'Pendiente' ? 'bg-[#d5d6d8]' :
              documentos.secundario?.estado === 'Desaprobado' ? 'bg-[#f3242438]' :
                documentos.secundario?.estado === 'Aprobado' ? 'bg-[#24f35823]' : ''
              }  m-2 p-2 border-2 rounded-lg w-[90%] shadow-lg`}>
          <p>Título del Secundario</p>
          <p>
            Estado: {documentos.secundario?.estado}
            <span className={`${documentos.secundario?.estado === 'Pendiente' ? 'bg-gray-500' :
              documentos.secundario?.estado === 'Desaprobado' ? 'bg-red-500' :
                documentos.secundario?.estado === 'Aprobado' ? 'bg-green-500' : ''
              } h-3 w-3 ml-1 rounded-full inline-block mr-1`}></span>
          </p>
          <p>Observación: {documentos.secundario?.observacion}</p>
          {documentos.secundario?.estado === 'Desaprobado' && (
            <p>
              Volver a cargar datos:
              <>
                <Link href="/Secundariobis" className='border-solid text-[#003c71] shadow-md text-center rounded-lg border-sky-500'>
                  Has click aquí
                </Link>
              </>
            </p>
          )}
        </div>
        <div className={` ${documentos.medico?.estado === 'Pendiente' ? 'bg-[#d5d6d8]' :
              documentos.medico?.estado === 'Desaprobado' ? 'bg-[#f3242438]' :
                documentos.medico?.estado === 'Aprobado' ? 'bg-[#24f35823]' : ''
              } m-2 p-2 border-2 rounded-lg w-[90%] shadow-lg`}>
          <p>Certificado Médico</p>
          <p>
            Estado: {documentos.medico?.estado}
            <span className={`${documentos.medico?.estado === 'Pendiente' ? 'bg-gray-500' :
              documentos.medico?.estado === 'Desaprobado' ? 'bg-red-500' :
                documentos.medico?.estado === 'Aprobado' ? 'bg-green-500' : ''
              } h-3 w-3 ml-1 rounded-full inline-block mr-1`}></span>
          </p>
          <p>Observación: {documentos.medico?.observacion}</p>
          {documentos.medico?.estado === 'Desaprobado' && (
            <p>
              Volver a cargar datos:
              <>
                <Link href="/Medicobis" className='border-solid text-[#003c71] shadow-md text-center rounded-lg border-sky-500'>
                  Has click aquí
                </Link>
              </>
            </p>
          )}
        </div>
      </div>
      <div className=' bg-[#f4ff91] p-5 m-5 rounded-lg shadow-md  text-black w-[90%]'>
            <Image src="/img/advertencia.png" width={50} height={50} alt="Logo Uap" />
            <h4 >  Cuando los tres archivos hayan sido aprobados, 
              al comenzar el StartingUAP, tenés que dirigirte
              al stand de Secretaría Académica para presentar 
              los documentos <span className="font-bold">ORIGINALES</span> y verificar la documentación.
              </h4>
          </div>
    </div>
  );

}
