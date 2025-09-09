import { getReinforceMaterialsInfo } from "@/lib/api";
import { QUERY_KEYS } from "@/lib/constants";
import { REINFORCE_MATERIAL } from "@/lib/enum";
import { useReinforceStore } from "@/stores/reinforceStore";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

export default function useReinforceMaterials() {
  const [
    protector,
    cube,
    crystal,
    setProtector,
    setCube,
    setCrystal,
    setMaterialPrices,
  ] = useReinforceStore((state) => [
    state.protector,
    state.cube,
    state.crystal,
    state.setProtector,
    state.setCube,
    state.setCrystal,
    state.setMaterialPrices,
  ]);
  const { data } = useQuery({
    queryKey: [QUERY_KEYS.REINFORCE_MATERIAL_INFO],
    queryFn: async () => {
      const response = await getReinforceMaterialsInfo();
      return response;
    },
  });
  useEffect(() => {
    if (!data) {
      return;
    }
    setMaterialPrices({
      [REINFORCE_MATERIAL.무색큐브조각]: data[REINFORCE_MATERIAL.무색큐브조각],
      [REINFORCE_MATERIAL.조화의결정체]: data[REINFORCE_MATERIAL.조화의결정체],
      [REINFORCE_MATERIAL.증폭보호권]: data[REINFORCE_MATERIAL.증폭보호권],
    });
  }, [data, setMaterialPrices]);

  return { protector, cube, crystal, setProtector, setCube, setCrystal };
}
