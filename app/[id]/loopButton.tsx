'use client'
import { LoopIn, UnLoop } from "@/actions/loop-in";
import { useState } from "react";

const LoopButton = ({ user, post, loopedIn }: { user: string, post: number, loopedIn: boolean }) => {
  const [loop, setLoop] = useState<boolean>(loopedIn)
  const handleClick = () => {
    if (loop)
      UnLoop({ user: user, post: post })
    else
      LoopIn({ user: user, post: post })

    setLoop(!loop)
  }
  return (
    <>
      {user &&
        <div className="postLink h-16 flex justify-center" onClick={handleClick}>
          <img className="h-full w-auto" src={loop ? "account/loop-inactive.png" : "account/loop-active.png"} />
        </div >
      }
    </>
  )
}

export default LoopButton