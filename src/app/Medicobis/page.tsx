"use client"
import { useState, useEffect } from 'react'
import Link from 'next/link';
import { useSession } from 'next-auth/react'
import Image from 'next/image';
import { db, storage } from "../Firebase";
import { get, child, set, update } from 'firebase/database';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useRouter } from 'next/navigation';

function Medicobis() {
  const { data: session } = useSession();
  const [medicalFile, setMedicalFile] = useState<File[]>([]);
  const [isValidFiles, setIsValidFiles] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [documentos, setDocumentos] = useState(null);
  const router = useRouter();

  const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx'];
  useEffect(() => {
    if (session) {
      // Comprueba si el usuario existe
      get(child(db, `/Usuario/${session.user.name}`)).then((snapshot) => {
        if (snapshot.exists()) {
          setDocumentos(snapshot.val().documentos);
          if (snapshot.val().documentos.medico.estado !== "Desaprobado") {
            router.push('/Home');
          }
        }
      }).catch((error) => {
        console.error(error);
      });
    }
  }, [session]);
  const handleMedicalChange: React.ChangeEventHandler<HTMLInputElement> = e => {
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
        setMedicalFile(prevFiles => [...prevFiles, ...filesArray]);
      }
    }
  };
  const closeErrorMessage = () => {
    setErrorMessage(null);
  };


  const uploadMedical = async () => {
    if (!medicalFile || medicalFile.length === 0) return;

    let m = 0;
    for (const file of medicalFile) {
      m++;
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      if (!allowedExtensions.includes(fileExtension)) {
        console.error(`La extensión ${fileExtension} no está permitida.`);
        continue;
      }
      const fileName = `Certificado Medico_${m}.${fileExtension}`;
      const user = session?.user;
      if (user) {
        const fileRef = ref(storage, `${user.name}/${fileName}`);
        await uploadBytes(fileRef, file);
        update(child(db, `/Usuario/${user.name}/documentos/medico`), {
          estado: "Pendiente"
        });
      } else {
        console.error('Usuario no válido');
      }
    }
  }


  return (
    <div className=' h-screen w-auto bg-white'>
      <div className="scroll-sectionDni flex flex-col items-center text-black bg-white">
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
        <div className=' pt-4'>
          <Image src="/img/medico.jpeg" width={300} height={500} alt="Certificado Medico" />
        </div>
        <div className=' flex flex-col p-2 text-center'>
          <h4> Constancia Médica.</h4>
          <br />
          <h4>-Extendido por un médico matriculado, en el que conste que estás en condiciones de cursar una carrera de Nivel Superior. Además este certificado debe tener encabezado, fecha actual, firma y sello del profesional</h4>
          <br />
          <h4>-Esta imagen de un certificado es a modo ilustrativo.</h4>
          <br />
          <h4>-Si sos extranjero, no tiene que estar apostillado.</h4>
        </div>

        <div className="flex flex-col text-center items-center space-x-2">
          <input type="file" onChange={handleMedicalChange} id="fileInput" className="absolute opacity-0" multiple /> { /* Agregamos el atributo 'multiple' para permitir múltiples archivos */}
          <label htmlFor="fileInput" className="bg-blue-100 text-black rounded-md px-4 py-2 cursor-pointer border-dashed border-2 border-sky-500">
            <span className="flex flex-col items-center">
              <img src="/img/upload.png" alt="Icono" className="w-32 h-32 mr-2" />
              Seleccionar Archivo
            </span>
          </label>
          {medicalFile && medicalFile.length > 0 && (
            <div>
              <p>Archivos seleccionados:</p>
              <ul>
                {medicalFile.map((file, index) => (
                  <li key={index}>{file.name}</li>
                ))}
              </ul>
            </div>
          )}
          <button onClick={uploadMedical}>
            <Link
              href="/Home"
              className={`flex border-solid bg-[#003c71] text-white rounded-lg border-sky-500 p-5 mt-10 ${medicalFile.length === 0 ? 'pointer-events-none opacity-50' : '' // Desactiva el botón y cambia la opacidad si no hay archivos seleccionados
                }`}
            >
              Subir Constancia Medica
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Medicobis;
