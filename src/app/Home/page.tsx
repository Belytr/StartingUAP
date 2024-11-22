"use client"
import { useState, useEffect } from 'react'
import Link from 'next/link';
import { useSession } from 'next-auth/react'
import Image from 'next/image';
import { db } from "../Firebase";
import { get, child, set } from 'firebase/database';
import { useRouter } from 'next/navigation';

interface doc {
  estado: string;
}

export default function Home() {
  const { data: session } = useSession();
  const [documentos, setDocumentos] = useState<doc>({ estado: "null" });
  const router = useRouter();

  useEffect(() => {
    if (session) {
      // Comprueba si el usuario existe
      get(child(db, `/Usuario/${session.user.name}`)).then((snapshot) => {
        if (!snapshot.exists()) {
          // Si el usuario no existe, lo agrega a la base de datos
          set(child(db, `/Usuario/${session.user.name}`), {
            documentos: {
              dni: {
                estado: "null",
                observacion: "-"
              },
              medico: {
                estado: "null",
                observacion: "-"
              },
              secundario: {
                estado: "null",
                observacion: "-"
              }
            },
            mail: session.user.email,
            nombre: session.user.name
          });
        } else {
          // Si el usuario existe, guarda sus documentos en el estado
          setDocumentos(snapshot.val().documentos);
        }
      }).catch((error) => {
        console.error(error);
      });
    }
  }, [session]);

  // Calcula si al menos un documento tiene un estado de "null"
  const anyDocNull = documentos && Object.values(documentos).some(doc => doc.estado === "null");
  const allDocsNull = documentos && Object.values(documentos).every(doc => doc.estado === "null");
  return (
    <div className=' h-screen w-auto bg-white'>
      <div className="scroll-sectionDni flex flex-col items-center text-black bg-white">
        <div className=' pt-4'>
        </div>
        <div className=' flex flex-col p-2 text-center'>
          <div className=' bg-[#f4ff91] p-5 items-center rounded-lg shadow-md flex flex-col'>
            <Image src="/img/advertencia.png" width={50} height={50} alt="Logo Uap" />
            <h4 >  Por favor, tené en cuenta que toda la documentación que envíes debe ser escaneada directamente desde el documento
              <span className="font-bold"> ORIGINAL</span>, en
              <span className="font-bold" > COLOR</span> y en
              <span className="font-bold" > BUENA CALIDAD</span>.
              De lo contrario, lamentablemente, será rechazada.</h4>
          </div>
          <div className=' mt-3 p-5 items-center rounded-lg shadow-md flex flex-col '>
            <p>
              Documentación a subir:
            </p>
            <div className=' mt-1  border-solid'>
              <p>
                -DNI, PA, RG, CI u otro.
              </p>
            </div>

            <p>
              -Título del Secundario.
            </p>
            <p>
              -Certificado Médico
            </p>
            <p>
              A continuación, encontrás la explicación detallada de cómo subir los documentos.
            </p>
            <p>
              Los archivos deben estar en PDF o JPG.
            </p>
          </div>
          <button disabled={!anyDocNull}>
            <Link href="/Dni" className={`flex border-solid bg-[#003c71] text-white rounded-lg border-sky-500 p-5 ${!anyDocNull ? 'pointer-events-none opacity-50' : ''}`}>
              Comenzar
            </Link>
          </button>
          <button disabled={allDocsNull}>
            <Link href="/Estado" className={`flex border-solid bg-[#003c71] text-white rounded-lg border-sky-500 p-5 mt-1 ${allDocsNull ? 'pointer-events-none opacity-50' : ''}`}>
              Estado de los archivos
            </Link>
          </button>
        </div>
      </div>
    </div>
  )
}



