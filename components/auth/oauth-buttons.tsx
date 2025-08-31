import { Button } from "../ui/button"
import google from  "../../public/assets/images/auth/google.svg"
import Image from "next/image"
const OAuthButtons = () => {
  return (
    <div className="space-y-3 ">
    <Button
      variant="outline"
      className="w-full h-12 flex items-center justify-center  gap-3 border-2 border-gray-300/50 hover:bg-gray-50 transition-all duration-200 rounded-full font-medium"
      onClick={() => {}}
    >
      <Image src={google} alt="google" className="w-5 h-5" />
      Continue with Google
    </Button>
  </div>
  )
}
export default OAuthButtons