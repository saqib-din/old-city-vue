// Real client reviews shown on the home page.
// Add one object per review, and only publish a review with the client's permission.
//   {
//     name: 'Ahmed K.',                 // person or company as the client wants it shown
//     role: 'Project engineer · XYZ Contracting',
//     project: 'Road base',             // optional short tag
//     rating: 5,                        // 1–5
//     text: { en: ['Paragraph one', 'Paragraph two'], ar: ['…'] }   // ar is optional
//   }
// While this list is empty the site shows sample cards (from the locale files), each labelled
// "Sample", and no average rating. As soon as one real review is added here, only real reviews show.
export const reviews = []
