import { Footer } from "@/components/home/footer/Footer";
import Header from "@/components/home/Header/Header";


const CommonLayout = ({ children }: { children: React.ReactNode }) => {

    return (
        <>
            <Header />
            {children}
            <Footer />
        </>
    );
};

export default CommonLayout;

