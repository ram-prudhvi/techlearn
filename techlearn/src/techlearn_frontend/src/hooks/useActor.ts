// గమనిక: 'declarations/backend' అని వాడాలి (../ తీసేయాలి)
// import { createActor } from '../../../declarations/techlearn_backend';
import { createActor } from "declarations/techlearn_backend";
import { useContext, useEffect, useState } from 'react';
import { InternetIdentityContext } from './useInternetIdentity';

// Replace with your actual Canister ID or process.env variable
const canisterId = process.env.CANISTER_ID_BACKEND || process.env.BACKEND_CANISTER_ID;

export const useActor = () => {
  const { identity } = useContext(InternetIdentityContext);
  const [actor, setActor] = useState<any>(null);
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    const initActor = async () => {
      setIsFetching(true);
      try {
        const _actor = createActor(canisterId as string, {
          agentOptions: {
            identity,
            host: process.env.DFX_NETWORK === 'local' ? 'http://127.0.0.1:4943' : 'https://icp0.io',
          },
        });
        setActor(_actor);
      } catch (error) {
        console.error("Error creating actor:", error);
      } finally {
        setIsFetching(false);
      }
    };

    if (canisterId) {
      initActor();
    }
  }, [identity]);

  return { actor, isFetching };
};