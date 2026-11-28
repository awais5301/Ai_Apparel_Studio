declare global {
  var isSimulationMode: boolean;

  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: string;
        [key: string]: any;
      };
    }
  }
}

export {};
