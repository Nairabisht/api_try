
import Cart from "@/components/Cart";
import Country from "@/components/country";
import Navbar from "@/components/navbar";
import Navredux from "@/components/navredux";
import Shop from "@/components/shop";
import { store } from "@/state/store";
import Image from "next/image";
import { Provider } from "react-redux";
export default function Landing() {
  return (
    <div>
      {/* <Navbar/> */}
      {/* <Country/> */}
      <Provider store={store}>
      <Navredux/>
      <Shop/>
      <Cart/>
      </Provider>
    
    </div>
  );
}
