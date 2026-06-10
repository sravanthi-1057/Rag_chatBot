import os

from tools.base_tool import BaseTool


class DBTool(BaseTool):

    def execute(self, query):

        pdfs = []

        for file in os.listdir("pdfs"):

            if file.endswith(".pdf"):
                pdfs.append(file)

        query = query.lower()

        if "how many" in query:

            return {
                "answer": f"There are {len(pdfs)} PDF documents uploaded.",
                "sources": []
            }

        if "list" in query or "documents" in query:

            return {
                "answer": "\n".join(pdfs),
                "sources": []
            }

        return {
            "answer": "No database information found.",
            "sources": []
        }