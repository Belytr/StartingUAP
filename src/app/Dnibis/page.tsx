"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import NextImage from 'next/image';
import { db, storage } from "../Firebase";
import { useRouter } from 'next/navigation';
import { get, child, update } from 'firebase/database';
import { ref, uploadBytes, uploadString } from 'firebase/storage';
import { jsPDF } from 'jspdf';

function Dni() {
  const { data: session } = useSession();
  const [dniFiles, setDniFiles] = useState<File[]>([]);
  const [isValidFiles, setIsValidFiles] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [documentos, setDocumentos] = useState(null);
  const router = useRouter();
  const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'pdf'];

  useEffect(() => {
    const checkUser = async () => {
      if (session) {
        try {
          const snapshot = await get(child(db, `/Usuario/${session.user.name}`));
          if (snapshot.exists()) {
            setDocumentos(snapshot.val().documentos);
            if (snapshot.val().documentos.dni.estado !== "Desaprobado") {
              router.push('/Secundario');
            }
          }
        } catch (error) {
          console.error(error);
        }
      }
    };
    checkUser();
  }, [session]);

  const handleDniChange: React.ChangeEventHandler<HTMLInputElement> = e => {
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
        setDniFiles(prevFiles => [...prevFiles, ...filesArray]);
      }
    }
  };

  const closeErrorMessage = () => {
    setErrorMessage(null);
  };

  const uploadDni = async () => {
    if (!dniFiles || dniFiles.length === 0) return;

    const pdfFiles = dniFiles.filter(file => file.name.endsWith('.pdf'));
    const imageFiles = dniFiles.filter(file => !file.name.endsWith('.pdf'));

    if (pdfFiles.length > 0 && imageFiles.length === 0) {
      // Solo archivos PDF
      const user = session?.user;
      if (user) {
        for (const file of pdfFiles) {
          const fileRef = ref(storage, `${user.name}/${file.name}`);
          await uploadBytes(fileRef, file);
        }
        await update(child(db, `/Usuario/${user.name}/documentos/dni`), {
          estado: "Pendiente"
        });
        router.push('/Secundario');
      } else {
        console.error('Usuario no válido');
      }
    } else if (imageFiles.length > 0) {
      // Solo imágenes
      const doc = new jsPDF();
      let imageCounter = 0;

      for (const file of imageFiles) {
        imageCounter++;
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
          const base64Image = reader.result;

          if (typeof base64Image === "string") {
            const img = new window.Image(); // Usar el objeto `window.Image` para crear una imagen
            img.src = base64Image;
            img.onload = async () => {
              const pageWidth = doc.internal.pageSize.getWidth();
              const pageHeight = doc.internal.pageSize.getHeight();
              const imgWidth = img.width;
              const imgHeight = img.height;
              const widthRatio = pageWidth / imgWidth;
              const heightRatio = pageHeight / imgHeight;
              const ratio = Math.min(widthRatio, heightRatio);
              const newWidth = imgWidth * ratio;
              const newHeight = imgHeight * ratio;
              const x = (pageWidth - newWidth) / 2;
              const y = (pageHeight - newHeight) / 2;

              if (imageCounter > 1) {
                doc.addPage();
              }
              doc.addImage(img, 'JPEG', x, y, newWidth, newHeight);

              if (imageCounter === imageFiles.length) {
                const pdfOutput = doc.output('datauristring');
                const user = session?.user;
                if (user) {
                  const pdfRef = ref(storage, `${user.name}/DNI.pdf`);
                  await uploadString(pdfRef, pdfOutput, 'data_url');

                  // Subir archivos PDF por separado
                  for (const file of pdfFiles) {
                    const fileRef = ref(storage, `${user.name}/${file.name}`);
                    await uploadBytes(fileRef, file);
                  }

                  await update(child(db, `/Usuario/${user.name}/documentos/dni`), {
                    estado: "Pendiente"
                  });

                  router.push('/Secundario');
                } else {
                  console.error('Usuario no válido');
                }
              }
            };
          }
        };
      }
    } else if (pdfFiles.length > 0 && imageFiles.length > 0) {
      // Imágenes y archivos PDF
      const doc = new jsPDF();
      let imageCounter = 0;

      for (const file of imageFiles) {
        imageCounter++;
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = async () => {
          const base64Image = reader.result;

          if (typeof base64Image === "string") {
            const img = new window.Image(); // Usar el objeto `window.Image` para crear una imagen
            img.src = base64Image;
            img.onload = async () => {
              const pageWidth = doc.internal.pageSize.getWidth();
              const pageHeight = doc.internal.pageSize.getHeight();
              const imgWidth = img.width;
              const imgHeight = img.height;
              const widthRatio = pageWidth / imgWidth;
              const heightRatio = pageHeight / imgHeight;
              const ratio = Math.min(widthRatio, heightRatio);
              const newWidth = imgWidth * ratio;
              const newHeight = imgHeight * ratio;
              const x = (pageWidth - newWidth) / 2;
              const y = (pageHeight - newHeight) / 2;

              if (imageCounter > 1) {
                doc.addPage();
              }
              doc.addImage(img, 'JPEG', x, y, newWidth, newHeight);

              if (imageCounter === imageFiles.length) {
                const pdfOutput = doc.output('datauristring');
                const user = session?.user;
                if (user) {
                  const pdfRef = ref(storage, `${user.name}/DNI.pdf`);
                  await uploadString(pdfRef, pdfOutput, 'data_url');

                  // Subir archivos PDF por separado
                  for (const file of pdfFiles) {
                    const fileRef = ref(storage, `${user.name}/${file.name}`);
                    await uploadBytes(fileRef, file);
                  }

                  await update(child(db, `/Usuario/${user.name}/documentos/dni`), {
                    estado: "Pendiente"
                  });

                  router.push('/Secundario');
                } else {
                  console.error('Usuario no válido');
                }
              }
            };
          }
        };
      }
    }
  };

  return (
    <div className='h-screen w-auto bg-white'>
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

        <div className='pt-4'>
          <NextImage src="/img/dniFrente.png" width={300} height={500} alt="DNI Frente" />
          <NextImage src="/img/dniDorso.png" width={300} height={500} alt="DNI Dorso" />
        </div>
        <div className='flex flex-col p-2 text-center'>
          <h4>-Debe ser DNI, CI, PA, RG u otro documento válido.</h4>
          <br />
          <h4>-Fotos claras del frente y dorso del documento.</h4>
        </div>

        <div className="flex flex-col text-center items-center space-x-2">
          <input type="file" onChange={handleDniChange} id="fileInput" className="absolute opacity-0" multiple />
          <label htmlFor="fileInput" className="bg-blue-100 text-black rounded-md px-4 py-2 cursor-pointer border-dashed border-2 border-sky-500 shadow-lg">
            <span className="flex flex-col items-center">
              <img src="/img/upload.png" alt="Icono" className="w-32 h-32 mr-2" />
              Seleccionar Archivos
            </span>
          </label>

          {dniFiles && dniFiles.length > 0 && (
            <div>
              <p>Archivos seleccionados:</p>
              <ul>
                {dniFiles.map((file, index) => (
                  <li key={index}>{file.name}</li>
                ))}
              </ul>
            </div>
          )}
          <button
            onClick={uploadDni}
            disabled={!isValidFiles || dniFiles.length === 0}
            className="bg-blue-500 text-white py-2 px-4 rounded mt-4 hover:bg-blue-700"
          >
            Subir Archivos
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dni;
