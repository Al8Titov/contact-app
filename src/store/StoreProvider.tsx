import {createContext, FC, ReactNode, useContext, useEffect, useMemo} from 'react';
import {ContactsStore} from './ContactsStore';

const StoreContext = createContext<ContactsStore | null>(null);

type StoreProviderProps = {
  children: ReactNode;
};

export const StoreProvider: FC<StoreProviderProps> = ({children}) => {
  const store = useMemo(() => new ContactsStore(), []);

  useEffect(() => {
    void store.loadData();
  }, [store]);

  return (
    <StoreContext.Provider value={store}>
      {children}
    </StoreContext.Provider>
  );
};

export const useContactsStore = (): ContactsStore => {
  const store = useContext(StoreContext);

  if (!store) {
    throw new Error('useContactsStore must be used inside StoreProvider');
  }

  return store;
};
