import React, { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // ---------- Clients ----------
  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem("clients");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "ABC Pvt Ltd", gst: "27ABCDE1234F1Z5", phone: "9876543210", status: "Active" },
          { id: 2, name: "XYZ Industries", gst: "27XYZDE5678G1Z2", phone: "9123456780", status: "Pending" },
          { id: 3, name: "MNO Traders", gst: "27MNOAB4321K1Z9", phone: "9988776655", status: "Active" },
        ];
  });

  // ---------- Subsidies ----------
  const [subsidies, setSubsidies] = useState(() => {
    const saved = localStorage.getItem("subsidies");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, client: "ABC Pvt Ltd", scheme: "MSME Support", amount: 500000, status: "Approved" },
          { id: 2, client: "XYZ Industries", scheme: "Startup India", amount: 300000, status: "Pending" },
        ];
  });

  // ---------- Documents ----------
  const [documents, setDocuments] = useState(() => {
    const saved = localStorage.getItem("documents");
    return saved ? JSON.parse(saved) : [];
  });

  // ---------- SAVE TO localStorage ----------
  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem("subsidies", JSON.stringify(subsidies));
  }, [subsidies]);

  useEffect(() => {
    localStorage.setItem("documents", JSON.stringify(documents));
  }, [documents]);

  return (
    <AppContext.Provider
      value={{
        clients,
        setClients,
        subsidies,
        setSubsidies,
        documents,
        setDocuments,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
