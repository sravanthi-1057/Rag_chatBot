import axios from "axios";

export const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const uploadPDF = async (
  file: File
) => {

  const formData = new FormData();

  formData.append("file", file);

  return api.post(
    "/upload",
    formData
  );
};

export const askQuestion = async (
  message: string
) => {

  return api.post(
    "/chat",
    {
      message
    }
  );
};

export const getDocuments = async () => {
  return api.get("/documents");
};

export const deleteDocument = async (
  filename: string
) => {
  return api.delete(
    `/documents/${filename}`
  );
};