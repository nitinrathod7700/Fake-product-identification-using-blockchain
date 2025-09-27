import { Company, DeliveryAgency, User } from "@/Types";
import { createContext, useContext, useState, ReactNode } from "react";

interface AuthContextType {
  user: User | Company | DeliveryAgency | null;
  setUser: (user: User | Company | DeliveryAgency | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | Company | DeliveryAgency | null>(
    null
  );

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
