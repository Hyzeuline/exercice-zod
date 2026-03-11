import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(err.stack);

  // Erreur de validation Mongoose
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Erreur de validation",
      errors: Object.values(err.errors).map((e: any) => e.message),
    });
  }

  // Erreur de duplicate (contrainte unique)
  if (err.code === 11000) {
    return res.status(409).json({
      message: "Cette valeur existe déjà",
      field: Object.keys(err.keyPattern)[0],
    });
  }

  // Erreur de cast (ID mal formaté)
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "ID invalide",
    });
  }

  // Erreur métier (ex: suppression navire avec pirates)
  if (err.message && err.message.includes("Impossible de supprimer")) {
    return res.status(400).json({
      message: err.message,
    });
  }

  //Erreur de validation Zod
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Erreur de validation",
      errors: err.issues.map(e => {
        return {
          field: e.path.join("."),
          message: e.message,
        };
      }),
    });
  }

  // Erreur générique
  res.status(500).json({ message: "Erreur interne du serveur" });
};

export default errorHandler;
