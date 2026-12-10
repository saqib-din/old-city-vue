// Real client reviews shown on the home page.
// Add one object per review, and only publish a review with the client's permission.
//   {
//     name: 'Ahmed K.',                 // person or company as the client wants it shown
//     role: 'Project engineer · XYZ Contracting',
//     project: 'Road base',             // optional short tag
//     rating: 5,                        // 1–5
//     text: { en: ['Paragraph one', 'Paragraph two'], ar: ['…'] }   // ar is optional
//   }
// While this list is empty the live site shows an invitation card instead of reviews;
// the development server (npm run dev) shows clearly marked sample cards so the design can be previewed.
export const reviews = []
