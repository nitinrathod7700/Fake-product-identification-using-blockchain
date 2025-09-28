"use client";
import { useEffect, useState } from "react";
import { DeliveryAgency } from "@/Types";
import { IconMail, IconMapPin, IconPhone } from "@tabler/icons-react";

export default function ViewDeliveryAgencies() {
  const [deliveryAgencies, setDeliveryAgencies] = useState<DeliveryAgency[]>(
    []
  );
  const [search, setSearch] = useState({
    search: "",
    state: "",
    district: "",
    taluka: "",
  });
  const [states, setStates] = useState<string[]>([]);
  const [districts, setDistricts] = useState<string[]>([]);
  const [talukas, setTalukas] = useState<string[]>([]);

  // Fetch delivery agencies on mount
  useEffect(() => {
    const fetchDeliveryAgencies = async () => {
      try {
        const response = await fetch(`/api/delivery-agencies`);
        const data = await response.json();
        setDeliveryAgencies(data.deliveryAgencies);
        setFilteredAgencies(data.deliveryAgencies); // Initialize with all agencies
      } catch (error) {
        console.log("Error in fetching delivery agencies", error);
      }
    };
    fetchDeliveryAgencies();
  }, []);

  useEffect(() => {
    if (deliveryAgencies.length > 0) {
      const uniqueStates = [
        ...new Set(deliveryAgencies.map((agency) => agency.address?.state)),
      ];
      setStates(uniqueStates);
    }
  }, [deliveryAgencies]);

  useEffect(() => {
    if (search.state) {
      const filteredDistricts = [
        ...new Set(
          deliveryAgencies
            .filter((agency) => agency.address?.state === search.state)
            .map((agency) => agency.address?.district)
        ),
      ];
      setDistricts(filteredDistricts);
    } else {
      setDistricts([]);
    }
  }, [search.state, deliveryAgencies]);

  useEffect(() => {
    if (search.district) {
      const filteredTalukas = [
        ...new Set(
          deliveryAgencies
            .filter((agency) => agency.address?.district === search.district)
            .map((agency) => agency.address?.taluka)
        ),
      ];
      setTalukas(filteredTalukas);
    } else {
      setTalukas([]);
    }
  }, [search.district, deliveryAgencies]);

  const filterAgencies = deliveryAgencies.filter((agency) => {
    if (!search.search && !search.state && !search.district && !search.taluka) {
      return true;
    }

    return (
      (search.search &&
        agency.name.toLowerCase().includes(search.search.toLowerCase())) ||
      (search.state && agency.address?.state === search.state) ||
      (search.district && agency.address?.district === search.district) ||
      (search.taluka && agency.address?.taluka === search.taluka)
    );
  });

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center">View Delivery Agencies</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 mx-auto w-full">
        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            Search <span className="text-error">*</span>
          </legend>
          <input
            type="text"
            placeholder="Search by name"
            className="input input-bordered w-full"
            value={search.search}
            onChange={(e) => setSearch({ ...search, search: e.target.value })}
          />
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            State <span className="text-error">*</span>
          </legend>
          <select
            className="select select-bordered w-full captalize"
            value={search.state}
            onChange={(e) => setSearch({ ...search, state: e.target.value })}
          >
            <option value="">All State</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            District <span className="text-error">*</span>
          </legend>
          <select
            className="select select-bordered w-full captalize"
            value={search.district}
            onChange={(e) => setSearch({ ...search, district: e.target.value })}
          >
            <option value="">All Districts</option>
            {districts.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </fieldset>

        <fieldset className="fieldset">
          <legend className="fieldset-legend">
            Taluka <span className="text-error">*</span>
          </legend>
          <select
            className="select select-bordered w-full capitalize"
            value={search.taluka}
            onChange={(e) => setSearch({ ...search, taluka: e.target.value })}
          >
            <option value="">All Talukas</option>
            {talukas.map((taluka) => (
              <option key={taluka} value={taluka}>
                {taluka}
              </option>
            ))}
          </select>
        </fieldset>
      </div>

      {filterAgencies.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filterAgencies.map((agency) => (
            <div key={agency._id} className="card bg-base-300 shadow-xl">
              <figure className="h-48 w-full overflow-hidden">
                <img
                  src={agency.profileImage}
                  alt={agency.name}
                  className="object-contain"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{agency.name}</h2>
                <p className="flex flex-row gap-2">
                  <IconPhone /> {agency.phone}
                </p>
                <p className="flex flex-row gap-2">
                  <IconMail /> {agency.email}{" "}
                </p>
                <p className="flex flex-row gap-2">
                  <IconMapPin /> {agency.address?.street},{" "}
                  {agency.address?.taluka}, {agency.address?.district},{" "}
                  {agency.address?.state} - {agency.address?.pincode}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-2xl">No delivery agencies found.</p>
      )}
    </div>
  );
}
