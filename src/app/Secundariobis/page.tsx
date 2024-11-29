//page
"use client"
import { useState, useEffect } from "react";
import { useSession } from 'next-auth/react';
import ArgentinaSection from './secArg'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import ExtranjeroSection from './secExt'
import Link from 'next/link';
import { db, storage } from "../Firebase";
import { get, child, set, update } from 'firebase/database';
import { useRouter } from 'next/navigation';

function Secundariobis() {
  const { data: session } = useSession();
  const [nacionality, setNacionality] = useState<string | null>(null);
  const [titleFile, setTitleFile] = useState<File[]>([]);
  const [isValidFiles, setIsValidFiles] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [documentos, setDocumentos] = useState(null);
  const router = useRouter();
  const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx'];
  useEffect(() => {
    if (session) {
      get(child(db, `/Usuario/${session.user.name}`)).then((snapshot) => {
        if (snapshot.exists()) {
          setDocumentos(snapshot.val().documentos);
          if (snapshot.val().documentos.secundario.estado !== "Desaprobado") {
            router.push('/Home');
          }
        }
      }).catch((error) => {
        console.error(error);
      });
    }
  }, [session]);

  const handleTitleChange: React.ChangeEventHandler<HTMLInputElement> = e => {
    if (e.target.files) {
      setErrorMessage(null);
      const filesArray = Array.from(e.target.files);
      const areValidFiles = filesArray.every(file => {
        const fileExtension = file.name.split('.').pop()?.toLowerCase();
        const isValid = allowedExtensions.includes(fileExtension);
        if (!isValid) {
          setErrorMessage(`Formato no admitido para el archivo ${file.name}`);
        }
        return isValid;
      });
      setIsValidFiles(areValidFiles);
      if (areValidFiles) {
        setTitleFile(prevFiles => [...prevFiles, ...filesArray]);
      }
    }
  };

  const closeErrorMessage = () => {
    setErrorMessage(null);
  };

  const uploadTitle = async () => {
    if (!titleFile || titleFile.length === 0) return;
    const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx'];

    let c = 0;
    for (const file of titleFile) {
      c++;
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      if (!allowedExtensions.includes(fileExtension)) {
      console.error(`La extensión ${fileExtension} no está permitida.`);
      continue; 
    }
      const fileName = `Titulo del Secundario ${c}.${fileExtension}`; 
      const user = session?.user; 

      if (user) {
        const fileRef = ref(storage, `${user.name}/${fileName}`);
        await uploadBytes(fileRef, file);

        update(child(db, `/Usuario/${user.name}/documentos/secundario`), {
          estado: "Pendiente"
        });
      } else {
        console.error('Usuario no válido');
      }
    }
  }


  const handleArg = () => {
    setNacionality('argentina');
  };

  const handleExt = () => {
    setNacionality('extranjero');
  }

  return (
    <div className="h-full w-full  flex flex-col text-center items-center bg-white text-black">
      <div>
        <h1>Seleccioná dónde terminaste tu secundario</h1>
        <div className={`flex flex-col items-center space-y-4 mt-[0%] ${nacionality ? 'pt-4' : 'mt-[70%]  mb-[180%] transform -translate-y-1/2'}`}>
          <button onClick={handleArg} className="border-solid bg-[#003c71] text-white rounded-lg border-sky-500 p-5">Argentino</button>
          <button onClick={handleExt} className="border-solid bg-[#003c71] text-white rounded-lg border-sky-500 p-5">Extranjero</button>
        </div>
      </div>

      {nacionality === 'argentina' && <ArgentinaSection />}
      {nacionality === 'extranjero' && <ExtranjeroSection />}

      {nacionality && (
        <div className="flex flex-col text-center items-center space-x-2 pt-4">
          <input type="file" onChange={handleTitleChange} id="fileInput" className="absolute opacity-0" multiple />
          <label htmlFor="fileInput" className="bg-blue-100 text-black rounded-md px-4 py-2 cursor-pointer border-dashed border-2 border-sky-500">
            <span className="flex flex-col items-center">
              <img src="/img/upload.png" alt="Icono" className="w-32 h-32 mr-2" />
              Seleccionar Archivos
            </span>
          </label>
          {titleFile && titleFile.length > 0 && (
            <div>
              <p>Archivos seleccionados:</p>
              <ul>
                {titleFile.map((file, index) => (
                  <li key={index}>{file.name}</li>
                ))}
              </ul>
            </div>
          )}
          <button onClick={uploadTitle} disabled={!titleFile || titleFile.length === 0}>
            <Link
              href="/Home"
              className={`flex border-solid bg-[#003c71] text-white rounded-lg border-sky-500 p-5 mt-4 ${(!titleFile || titleFile.length === 0) ? 'pointer-events-none opacity-50' : ''}`}
            >
              Subir Título Secundario
            </Link>
          </button>
          {errorMessage && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <div className="bg-white p-6 rounded shadow-md">
                <p className="mb-4">{errorMessage}</p>
                <button
                  onClick={closeErrorMessage}
                  className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-700"
                >
                  Cerrar
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Secundariobis;
