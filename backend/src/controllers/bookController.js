import { z } from "zod";
import { getBooks } from "../services/bookAggregatorService.js";

const querySchema = z.object({
  query: z.string().trim().min(2),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(30).default(20)
});

export async function listBooks(req, res) {
  const params = querySchema.parse(req.query);
  const result = await getBooks(params.query, params.page, params.limit);
  res.json(result);
}