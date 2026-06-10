from tools.rag_tool import RAGTool
from tools.db_tool import DBTool
from tools.web_tool import WebTool


class Router:

    def __init__(self):

        self.rag_tool = RAGTool()
        self.db_tool = DBTool()
        self.web_tool = WebTool()

    def route(self, query):

        q = query.lower()

        # Database Tool
        if (
            "how many pdf" in q
            or "list pdf" in q
            or "uploaded documents" in q
            or "uploaded files" in q
            or "list documents" in q
            or "show documents" in q
        ):

            return self.db_tool.execute(query)

        # Web Search Tool
        elif (
            "latest" in q
            or "news" in q
            or "today" in q
            or "current" in q
            or "recent" in q
        ):

            return self.web_tool.execute(query)

        # Default -> RAG Tool
        return self.rag_tool.execute(query)