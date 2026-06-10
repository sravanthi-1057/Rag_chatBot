from abc import ABC, abstractmethod


class BaseTool(ABC):

    @abstractmethod
    def execute(self, query):
        """
        Every tool must implement this method.
        """
        pass