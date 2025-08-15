import { useFrontStore } from "@/store/frontStore";
import { useRiotStore } from "@/store/riotStore";
import { useEffect, useMemo,  } from "react";
import { useItems } from "../queries/useItems";
import type { items } from "@/interfaces/Items";

export const useRiot = () => {
  const { items } = useItems();
  const { tab } = useFrontStore();

  const {
    isMatchActive,
    setChampionId,
    matchs,
    setMatchs,
    setModalChampion,
    modalChampion,
    modalMatch,
    setModalMatch,
    championId
  } = useRiotStore();

  const handleModal = (id: string) => {
    setChampionId(id);
    setModalChampion(true);
  };
  const handleChampions = (id: string) => {
    if (tab === "champs") {
      if (!isMatchActive) {
        handleModal(id);
      }

      if (isMatchActive) {
        const newData = matchs.includes(id)
          ? matchs.filter((item) => item !== id)
          : matchs.length < 2
          ? [...matchs, id]
          : [...matchs];
        setMatchs(newData);
      }
    }
  };

  const uniqueItems = useMemo(() => {
    if (!items?.data) return [];

    const dataUnique: items[] = [];
    items.data.forEach((item) => {
      if (!dataUnique.find((existing) => existing.name === item.name)) {
        dataUnique.push(item);
      }
    });
    return dataUnique;
  }, [items?.data]);

  useEffect(() => {
    if (!modalChampion) {
      setChampionId("");
    }
  }, [modalChampion]);

  useEffect(() => {
    if (!modalMatch) {
      setMatchs([]);
    }
  }, [modalMatch]);

  useEffect(() => {
    if (matchs.length === 2) {
      setModalMatch(true);
    }
  }, [matchs]);

  return {
    matchs,
    uniqueItems,
    modalChampion,
    championId,
    modalMatch,
    handleChampions,
    setModalChampion,
    setModalMatch,
  };
};
