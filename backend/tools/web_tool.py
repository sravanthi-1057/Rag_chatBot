import os

from dotenv import load_dotenv
from tavily import TavilyClient

from tools.base_tool import BaseTool

load_dotenv()


class WebTool(BaseTool):

    def __init__(self):

        self.client = TavilyClient(
            api_key=os.getenv("TAVILY_API_KEY")
        )

    def execute(self, query):

        try:

            result = self.client.search(
                query=query,
                max_results=3
            )

            answer = ""
            sources = []

            for item in result.get("results", []):

                title = item.get(
                    "title",
                    "Unknown Source"
                )

                content = item.get(
                    "content",
                    ""
                )

                url = item.get(
                    "url",
                    ""
                )

                answer += (
                    f"{title}\n"
                    f"{content}\n\n"
                )

                sources.append(
                    {
                        "file": title,
                        "page": "Web",
                        "preview": url
                    }
                )

            return {
                "answer": answer,
                "sources": sources
            }

        except Exception as e:

            return {
                "answer": f"Web search failed: {str(e)}",
                "sources": []
            }