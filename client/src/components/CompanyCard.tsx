import type { Company } from "../types/company";

interface Props {
  company: Company;
}

const CompanyCard = ({ company }: Props) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8">

      {/* Header */}
      <div className="flex items-center gap-6">

        <img
          src={`${company.branding.logo_url}?apiKey=_6AZ6VJVM2bJfpNNtFuAoQQKQeek8_68`}
          alt={company.name}
          className="w-20 h-20 object-contain border rounded-lg p-2"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/100x100?text=Logo";
          }}
        />

        <div>
          <h1 className="text-4xl font-bold">
            {company.name}
          </h1>

          <p className="text-gray-500 text-lg">
            {company.ticker}
          </p>

          <span
            className={`inline-block mt-2 px-3 py-1 rounded text-white ${
              company.active
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          >
            {company.active ? "Active" : "Inactive"}
          </span>
        </div>
      </div>

      {/* Information */}
      <div className="grid md:grid-cols-2 gap-10 mt-10">

        {/* Left */}
        <div className="space-y-2">

          <p><strong>Exchange :</strong> {company.primary_exchange}</p>

          <p><strong>Market :</strong> {company.market}</p>

          <p><strong>Type :</strong> {company.type}</p>

          <p><strong>Locale :</strong> {company.locale}</p>

          <p><strong>Currency :</strong> {company.currency_name}</p>

          <p><strong>Industry :</strong> {company.sic_description}</p>

          <p><strong>SIC Code :</strong> {company.sic_code}</p>

          <p><strong>Employees :</strong> {company.total_employees.toLocaleString()}</p>

          <p><strong>Phone :</strong> {company.phone_number}</p>

          <p><strong>Listed :</strong> {company.list_date}</p>

          <p><strong>Ticker Root :</strong> {company.ticker_root}</p>

        </div>

        {/* Right */}
        <div className="space-y-2">

          <p className="text-3xl font-bold text-blue-600">
            ${company.market_cap.toLocaleString()}
          </p>

          <p className="text-gray-500">
            Market Capitalization
          </p>

          <hr />

          <p>
            <strong>Website :</strong>
          </p>

          <a
            href={company.homepage_url}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline break-all"
          >
            {company.homepage_url}
          </a>

          <hr />

          <p><strong>CIK :</strong> {company.cik}</p>

          <p>
            <strong>Composite FIGI :</strong>
          </p>

          <p className="break-all">
            {company.composite_figi}
          </p>

          <p>
            <strong>Share Class FIGI :</strong>
          </p>

          <p className="break-all">
            {company.share_class_figi}
          </p>

          <p>
            <strong>Share Class Shares :</strong>{" "}
            {company.share_class_shares_outstanding.toLocaleString()}
          </p>

          <p>
            <strong>Weighted Shares :</strong>{" "}
            {company.weighted_shares_outstanding.toLocaleString()}
          </p>

          <p>
            <strong>Round Lot :</strong>{" "}
            {company.round_lot}
          </p>

        </div>

      </div>

      {/* Address */}
      <div className="mt-10">

        <h2 className="text-2xl font-bold mb-3">
          Address
        </h2>

        <div className="bg-gray-100 rounded-lg p-4">

          <p>{company.address.address1}</p>

          <p>
            {company.address.city},{" "}
            {company.address.state}
          </p>

          <p>{company.address.postal_code}</p>

        </div>

      </div>

      {/* Description */}
      <div className="mt-10">

        <h2 className="text-2xl font-bold mb-3">
          Company Description
        </h2>

        <p className="leading-8 text-gray-700 text-justify">
          {company.description}
        </p>

      </div>

    </div>
  );
};

export default CompanyCard;