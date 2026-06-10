from .base_tool import BaseTool
from rag import ask_question


class RAGTool(BaseTool):

    def execute(self, question):
        return ask_question(question)