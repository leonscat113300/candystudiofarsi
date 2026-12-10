import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Smartphone } from 'lucide-react';
import { Category, Game } from '../../types/content';
import { Button } from '../ui/Button';
import { GameIcon } from './GameIcon';
import { GooglePlayIcon } from './GooglePlayIcon';
import { CafeBazaarIcon, MyketIcon } from './StoreIcons';

export interface GameCardProps {
  game: Game;
  category?: Category;
}

export const GameCard: React.FC<GameCardProps> = ({ game, category }) => {
  const detailPath = `/games/${game.slug}`;
  const hasAnyStoreLink = Boolean(
    game.cafeBazaarUrl || game.myketUrl || game.googlePlayUrl
  );

  return (
    <article className="group candy-glass-card rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#BDA7FF]/40">
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <GameIcon game={game} size="lg" />
          {category ? (
            <div className="flex flex-wrap items-center justify-end gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#7652D6]/15 text-[#BDA7FF] border border-[#BDA7FF]/20">
                {category.name}
              </span>
            </div>
          ) : null}
        </div>

        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#cbc3d6]">
            <Smartphone size={13} className="text-[#BDA7FF]" />
            <span>{game.platform.join('، ')}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <CafeBazaarIcon size={13} />
              <MyketIcon size={13} />
              <GooglePlayIcon size={13} />
              <span>{game.storeName}</span>
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold tracking-normal text-white">
            {game.name}
          </h3>
          <p className="text-sm sm:text-[15px] text-[#cbc3d6] leading-relaxed">
            {game.shortDescription}
          </p>
        </div>
      </div>

      <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2.5">
        <Link to={detailPath}>
          <Button
            variant="primary"
            size="sm"
            rightIcon={<ArrowRight size={15} className="rtl:rotate-180" />}
          >
            بزن بریم تو بازی
          </Button>
        </Link>

        {game.cafeBazaarUrl ? (
          <a
            href={game.cafeBazaarUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<CafeBazaarIcon size={15} />}
              rightIcon={<ExternalLink size={13} />}
            >
              کافه‌بازار
            </Button>
          </a>
        ) : !hasAnyStoreLink ? (
          <Link
            to={detailPath}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#151123] border border-[#18B85A]/30 text-xs font-medium text-[#e7defa] hover:border-[#18B85A]/60 transition-colors"
          >
            <CafeBazaarIcon size={14} />
            <span>کافه‌بازار</span>
          </Link>
        ) : null}

        {game.myketUrl ? (
          <a
            href={game.myketUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<MyketIcon size={15} />}
              rightIcon={<ExternalLink size={13} />}
            >
              مایکت
            </Button>
          </a>
        ) : !hasAnyStoreLink ? (
          <Link
            to={detailPath}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#151123] border border-[#0095F6]/30 text-xs font-medium text-[#e7defa] hover:border-[#0095F6]/60 transition-colors"
          >
            <MyketIcon size={14} />
            <span>مایکت</span>
          </Link>
        ) : null}

        {game.googlePlayUrl ? (
          <a
            href={game.googlePlayUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<GooglePlayIcon size={15} />}
              rightIcon={<ExternalLink size={13} />}
            >
              گوگل‌پلی
            </Button>
          </a>
        ) : null}
      </div>
    </article>
  );
};
