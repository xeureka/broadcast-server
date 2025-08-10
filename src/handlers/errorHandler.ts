export const errorHandler = (error: any) => {
  console.error("WebSocket error: ", (error as Error).message);
};
