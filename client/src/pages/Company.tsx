import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Loader from "../components/Loader";
import CompanyCard from "../components/CompanyCard";

import { getCompany } from "../services/api";

import type { Company } from "../types/company";

const CompanyPage = () => {
  const { symbol } = useParams();

  const [company, setCompany] = useState<Company | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        if (!symbol) return;

        const data = await getCompany(symbol);

        setCompany(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, [symbol]);

  if (loading) {
    return <Loader />;
  }

  if (!company) {
    return (
      <h1 className="text-2xl font-bold">
        Company Not Found
      </h1>
    );
  }

  return (
    <div>
      <CompanyCard company={company} />
    </div>
  );
};

export default CompanyPage;