import FAQ from "./faq.index"
const faqs = [
  {
    question: "What is all the terminology/words used on here?",
    answer:
      [
        "• Thread - event invite",
        "• Ties - other users",
        "• Tie ins - Other people’s events that you have attended/will attend that are saved to your profile",
        "• My threads - thread a user has created"
      ]
  },
  {
    question: "How do I make a thread?",
    answer: [
      "Create an account or log in",
      "Select 'Create a Tie' from the header",
      "Threads are made similar by uploading an image, writing a description and title and clicking post!",
      "In future we would love to incorporate a design studio to make cool invites but until then, get creative, snap some shots and upload!"
    ]
  }
]


const FAQPage = () => {
  return (
    <div className="">
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      {faqs && faqs.map((faq, index) => <FAQ key={index} {...faq} />)}
    </div>
  )
}

export default FAQPage
