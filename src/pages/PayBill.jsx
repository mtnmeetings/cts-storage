export default function PayBill() {

  return (
    <div className="max-w-3xl mx-auto p-8 text-center">

      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Pay Your Storage Bill
      </h1>

      <p className="mb-6">
        Use PayPal to quickly and securely make your payment.
      </p>

      <a
        href="https://paypal.com"
        className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
      >
        Pay Now
      </a>

    </div>
  )
}